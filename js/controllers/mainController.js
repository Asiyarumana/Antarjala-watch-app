app.controller("AppController", [
  "$scope",
  "$location",
  function ($scope, $location) {
    function hasValidSession() {
      try {
        var sessionRaw = localStorage.getItem("ajw_session");
        if (!sessionRaw) return false;
        var session = JSON.parse(sessionRaw);
        if (!session || !session.email) return false;
        var usersRaw = localStorage.getItem("ajw_users");
        var users = usersRaw ? JSON.parse(usersRaw) : [];
        if (!Array.isArray(users)) return false;
        return users.some(function (u) {
          return u.email === session.email;
        });
      } catch (e) {
        return false;
      }
    }

    if (!hasValidSession()) {
      window.location.replace("index.html");
      return;
    }

    $scope.goTo = function (path) {
      $location.path(path);
    };

    $scope.isActive = function (path) {
      return $location.path() === path;
    };

    $scope.logout = function () {
      try {
        localStorage.removeItem("ajw_session");
        localStorage.removeItem("ajw_user");
      } catch (e) {
        /* ignore */
      }
      window.location.href = "index.html";
    };
  }
]);

app.controller("SplashController", [
  "$scope",
  "$location",
  "StorageService",
  function ($scope, $location, StorageService) {
    $scope.startApp = function () {
      var user = StorageService.getUser();
      if (user) {
        $location.path("/home");
        return;
      }
      $location.path("/login");
    };
  }
]);

app.controller("LoginController", [
  "$scope",
  "$location",
  "StorageService",
  function ($scope, $location, StorageService) {
    $scope.user = {
      name: "",
      mobile: ""
    };

    $scope.submitLogin = function (form) {
      if (form.$invalid) {
        return;
      }

      StorageService.saveUser({
        name: $scope.user.name.trim(),
        mobile: $scope.user.mobile
      });

      $location.path("/home");
    };
  }
]);

app.controller("HomeController", [
  "$scope",
  "$location",
  "$timeout",
  "StorageService",
  "WaterService",
  "LocationService",
  function ($scope, $location, $timeout, StorageService, WaterService, LocationService) {
    $scope.user = StorageService.getUser();
    if (!$scope.user) {
      $location.path("/login");
      return;
    }

    $scope.soilTypes = ["Sandy", "Clay", "Loamy", "Rocky"];
    $scope.wellTypes = ["Borewell", "Open Well", "Tube Well", "Hand Pump", "Recharge Well"];
    $scope.waterAvailabilityOptions = ["Yes", "No", "Low Water Level"];
    $scope.indianStates = LocationService.getStates();
    $scope.districts = [];
    $scope.districtsLoading = false;
    $scope.stateSearch = "";
    $scope.districtSearch = "";
    $scope.locationHints = {
      state: $scope.indianStates.length + " states & union territories",
      district: "Select a state first"
    };

    function defaultEntryForm() {
      return {
        ownerName: "",
        state: "",
        district: "",
        wellType: $scope.wellTypes[0],
        waterInWell: $scope.waterAvailabilityOptions[0],
        depth: "",
        yield: "",
        soilType: $scope.soilTypes[0]
      };
    }

    $scope.entryForm = defaultEntryForm();
    $scope.latestStatus = null;
    $scope.lastSubmittedEntry = null;

    function updateLocationHints() {
      if (!$scope.entryForm.state) {
        $scope.locationHints.state = $scope.indianStates.length + " states & union territories";
        $scope.locationHints.district = "Select a state first";
        return;
      }
      $scope.locationHints.state = "Selected: " + $scope.entryForm.state;
      if ($scope.districtsLoading) {
        $scope.locationHints.district = "Loading districts…";
        return;
      }
      var n = $scope.districts.length;
      $scope.locationHints.district = n
        ? n + " districts — choose yours"
        : "No districts listed";
    }

    $scope.onStateChange = function () {
      $scope.entryForm.district = "";
      $scope.districtSearch = "";
      $scope.districts = [];
      if (!$scope.entryForm.state) {
        $scope.districtsLoading = false;
        updateLocationHints();
        return;
      }
      $scope.districtsLoading = true;
      updateLocationHints();
      $timeout(function () {
        $scope.districts = LocationService.getDistricts($scope.entryForm.state);
        $scope.districtsLoading = false;
        updateLocationHints();
      }, 240);
    };

    $scope.$watch("entryForm.district", function (val) {
      if (val && $scope.entryForm.state) {
        $scope.locationHints.district = "Selected: " + val;
      } else if ($scope.entryForm.state && !$scope.districtsLoading) {
        updateLocationHints();
      }
    });

    function refreshRecent() {
      $scope.recentEntries = StorageService.getEntries().slice(0, 5);
    }

    function computeStats() {
      var entries = StorageService.getEntries();
      $scope.dashStats = {
        total: entries.length,
        safe: 0,
        medium: 0,
        critical: 0
      };
      entries.forEach(function (e) {
        if (e.status.zone === "Safe Zone") $scope.dashStats.safe += 1;
        else if (e.status.zone === "Medium Zone") $scope.dashStats.medium += 1;
        else if (e.status.zone === "Critical Zone") $scope.dashStats.critical += 1;
      });
    }

    refreshRecent();
    computeStats();

    $scope.submitEntry = function (form) {
      if (form.$invalid || !$scope.entryForm.state || !$scope.entryForm.district) {
        form.$setSubmitted();
        return;
      }

      var yieldValue = Number($scope.entryForm.yield);
      var depthValue = Number($scope.entryForm.depth);
      var status = WaterService.getStatus(yieldValue);
      var entry = {
        ownerName: $scope.entryForm.ownerName.trim(),
        state: $scope.entryForm.state,
        district: $scope.entryForm.district,
        wellType: $scope.entryForm.wellType,
        waterInWell: $scope.entryForm.waterInWell,
        depth: depthValue,
        yield: yieldValue,
        soilType: $scope.entryForm.soilType,
        status: status,
        alert: WaterService.buildAlert({
          ownerName: $scope.entryForm.ownerName.trim(),
          state: $scope.entryForm.state,
          district: $scope.entryForm.district,
          wellType: $scope.entryForm.wellType,
          waterInWell: $scope.entryForm.waterInWell,
          depth: depthValue,
          yield: yieldValue,
          status: status
        }),
        createdAt: new Date().toISOString()
      };

      StorageService.saveEntry(entry);
      $scope.latestStatus = status;
      $scope.lastSubmittedEntry = entry;
      $scope.entryForm = defaultEntryForm();
      $scope.districts = [];
      $scope.stateSearch = "";
      $scope.districtSearch = "";
      updateLocationHints();
      form.$setPristine();
      form.$setUntouched();
      refreshRecent();
      computeStats();
    };

    $scope.quickNavigate = function (path) {
      $location.path(path);
    };
  }
]);

app.controller("MapController", [
  "$scope",
  "$sce",
  "$timeout",
  "StorageService",
  function ($scope, $sce, $timeout, StorageService) {
    var defaultKey =
      typeof MAP_DEFAULT_KEY !== "undefined" ? MAP_DEFAULT_KEY : "karnataka";
    var locations = typeof MAP_LOCATIONS !== "undefined" ? MAP_LOCATIONS : {};

    $scope.mapSearchQuery = "";
    $scope.mapLoaded = false;
    $scope.mapLoading = true;
    $scope.currentRegionKey = defaultKey;
    $scope.currentRegionLabel = "Karnataka";
    $scope.mapStats = { total: 0, safe: 0, medium: 0, critical: 0 };
    $scope.mapLocationOptions = [];

    Object.keys(locations).forEach(function (key) {
      $scope.mapLocationOptions.push({ key: key, label: locations[key].label });
    });

    function normalizeQuery(q) {
      return String(q || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
    }

    function resolveLocationKey(query) {
      var q = normalizeQuery(query);
      if (!q) {
        return defaultKey;
      }

      var keys = Object.keys(locations).sort(function (a, b) {
        var la = locations[a].label || "";
        var lb = locations[b].label || "";
        return lb.length - la.length;
      });
      var i;
      var key;
      var loc;
      var k;
      var keyword;
      var labelNorm;

      for (i = 0; i < keys.length; i += 1) {
        key = keys[i];
        if (key === defaultKey) {
          continue;
        }
        loc = locations[key];
        labelNorm = normalizeQuery(loc.label);
        if (key === q.replace(/\s/g, "") || labelNorm === q) {
          return key;
        }
        if (labelNorm.indexOf(q) !== -1 || q.indexOf(labelNorm) !== -1) {
          return key;
        }
        if (loc.keywords) {
          for (k = 0; k < loc.keywords.length; k += 1) {
            keyword = loc.keywords[k];
            if (q.indexOf(keyword) !== -1 || keyword.indexOf(q) !== -1) {
              return key;
            }
          }
        }
      }

      if (q.indexOf("karnataka") !== -1 || q === "ka" || q.indexOf("ka ") === 0) {
        return defaultKey;
      }

      return defaultKey;
    }

    function setMapRegion(key, options) {
      var opts = options || {};
      var loc = locations[key] || locations[defaultKey];
      if (!loc) {
        return;
      }

      if (!opts.force && $scope.currentRegionKey === key && $scope.mapEmbedUrl) {
        return;
      }

      $scope.mapLoading = true;
      $scope.mapLoaded = false;
      $scope.currentRegionKey = key;
      $scope.currentRegionLabel = loc.label;
      $scope.mapEmbedUrl = $sce.trustAsResourceUrl(loc.embedUrl);
      $scope.mapOpenUrl = loc.openUrl;

      if (opts.syncSearch !== false && !opts.skipSearchSync) {
        $scope.mapSearchQuery = key === defaultKey ? "" : loc.label;
      }
    }

    $scope.selectMapLocation = function (key) {
      setMapRegion(key, { force: true, skipSearchSync: true });
      $scope.mapSearchQuery = locations[key] ? locations[key].label : "";
    };

    $scope.onMapSearchChange = function () {
      var key = resolveLocationKey($scope.mapSearchQuery);
      setMapRegion(key, { syncSearch: false });
    };

    $scope.onMapSearchKeydown = function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var key = resolveLocationKey($scope.mapSearchQuery);
        setMapRegion(key, { force: true, syncSearch: false });
      }
    };

    $scope.resetMapSearch = function () {
      $scope.mapSearchQuery = "";
      setMapRegion(defaultKey, { force: true });
    };

    $scope.onMapIframeLoad = function () {
      $scope.mapLoading = false;
      $scope.mapLoaded = true;
    };

    $scope.mapWaterLevel = {
      label: "Water level",
      value: "—",
      detail: "Awaiting readings",
      className: "map-water-badge--neutral"
    };

    $scope.zones = [
      { name: "Safe Zone", className: "zone-safe", hint: "High yield regions" },
      { name: "Medium Zone", className: "zone-medium", hint: "Watch and recharge" },
      { name: "Critical Zone", className: "zone-critical", hint: "Immediate action needed" }
    ];

    function computeWaterLevel() {
      var entry = $scope.latestEntry;
      if (!entry) {
        $scope.mapWaterLevel = {
          label: "Water level",
          value: "—",
          detail: "Add a Home entry to measure",
          className: "map-water-badge--neutral"
        };
        return;
      }
      var yieldVal = Number(entry.yield) || 0;
      var pct = Math.min(100, Math.max(0, Math.round((yieldVal / 250) * 100)));
      var zone = entry.status && entry.status.zone ? entry.status.zone : "Unknown";
      var badgeClass = "map-water-badge--critical";
      if (zone === "Safe Zone") {
        badgeClass = "map-water-badge--safe";
      } else if (zone === "Medium Zone") {
        badgeClass = "map-water-badge--medium";
      }
      $scope.mapWaterLevel = {
        label: "Yield index",
        value: pct + "%",
        detail: zone + " · " + yieldVal + " units",
        className: badgeClass
      };
    }

    function refreshMapData() {
      var entries = StorageService.getEntries();
      $scope.latestEntry = entries.length ? entries[0] : null;
      computeWaterLevel();
      $scope.mapStats = { total: 0, safe: 0, medium: 0, critical: 0 };
      entries.forEach(function (e) {
        $scope.mapStats.total += 1;
        if (e.status.zone === "Safe Zone") $scope.mapStats.safe += 1;
        else if (e.status.zone === "Medium Zone") $scope.mapStats.medium += 1;
        else if (e.status.zone === "Critical Zone") $scope.mapStats.critical += 1;
      });
    }

    refreshMapData();
    setMapRegion(defaultKey, { force: true, skipSearchSync: true });

    $timeout(function () {
      if (!$scope.mapLoaded) {
        $scope.mapLoading = false;
        $scope.mapLoaded = true;
      }
    }, 1500);
  }
]);

app.controller("RechargeController", [
  "$scope",
  "StorageService",
  "RECHARGE_METHODS",
  "$document",
  "$timeout",
  function ($scope, StorageService, RECHARGE_METHODS, $document, $timeout) {
    var FOCUSABLE_SEL =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    var previousActiveElement = null;

    $scope.methods = RECHARGE_METHODS;
    $scope.searchText = "";
    $scope.activeCategory = "All";
    $scope.categories = [
      "All",
      "Rainwater Harvesting",
      "Recharge Pit",
      "Percolation Tank",
      "Borewell Recharge",
      "Water Conservation"
    ];

    $scope.readMoreOpen = false;
    $scope.selectedMethod = null;

    function benefitsSearchText(method) {
      if (!method.benefits || !method.benefits.length) return "";
      return method.benefits.join(" ");
    }

    function stepsSearchText(method) {
      if (!method.steps || !method.steps.length) return "";
      return method.steps.join(" ");
    }

    $scope.setCategory = function (cat) {
      $scope.activeCategory = cat;
    };

    $scope.filterMethod = function (method) {
      var q = ($scope.searchText || "").toLowerCase();
      var blob =
        method.title +
        " " +
        (method.shortDesc || "") +
        " " +
        (method.fullDesc || "") +
        " " +
        (method.category || "") +
        " " +
        (method.soilType || "") +
        " " +
        (method.conservationAdvantages || "") +
        " " +
        benefitsSearchText(method) +
        " " +
        stepsSearchText(method);
      var searchMatch = !q || blob.toLowerCase().indexOf(q) !== -1;
      var catMatch = $scope.activeCategory === "All" || method.category === $scope.activeCategory;
      return searchMatch && catMatch;
    };

    /** Move modal to document.body so position:fixed is not clipped by transformed ancestors or ng-view. */
    function mountModalToBody() {
      $timeout(function () {
        var overlay = document.querySelector("[data-recharge-modal-overlay]");
        if (!overlay) return;
        if (overlay.parentNode !== document.body) {
          document.body.appendChild(overlay);
        }
        var scrollEl = overlay.querySelector(".recharge-modal__scroll");
        if (scrollEl) {
          scrollEl.scrollTop = 0;
        }
        var closeBtn = overlay.querySelector(".recharge-modal__close");
        if (closeBtn && typeof closeBtn.focus === "function") {
          closeBtn.focus();
        }
      }, 0);
    }

    $scope.openReadMore = function (method) {
      previousActiveElement = document.activeElement;
      $scope.selectedMethod = method;
      $scope.readMoreOpen = true;
      document.body.classList.add("recharge-modal-open");
      StorageService.recordRechargeMethod(method.id);
      mountModalToBody();
    };

    $scope.closeReadMore = function () {
      $scope.readMoreOpen = false;
      $scope.selectedMethod = null;
      document.body.classList.remove("recharge-modal-open");
      $timeout(function () {
        if (previousActiveElement && typeof previousActiveElement.focus === "function") {
          try {
            previousActiveElement.focus();
          } catch (err) {
            /* ignore */
          }
        }
        previousActiveElement = null;
      }, 0);
    };

    function onKeydown(e) {
      var esc = e.key === "Escape" || e.keyCode === 27;
      if (esc && $scope.readMoreOpen) {
        e.preventDefault();
        $timeout(function () {
          $scope.closeReadMore();
        });
        return;
      }

      if (!$scope.readMoreOpen || e.key !== "Tab") {
        return;
      }

      var overlay = document.querySelector("[data-recharge-modal-overlay]");
      if (!overlay || !overlay.contains(e.target)) {
        return;
      }

      var dialog = overlay.querySelector(".recharge-modal");
      if (!dialog) {
        return;
      }

      var list = dialog.querySelectorAll(FOCUSABLE_SEL);
      if (!list.length) {
        return;
      }

      var first = list[0];
      var last = list[list.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    $document.on("keydown", onKeydown);
    $scope.$on("$destroy", function () {
      $document.off("keydown", onKeydown);
      document.body.classList.remove("recharge-modal-open");
      var overlay = document.querySelector("[data-recharge-modal-overlay]");
      if (overlay) {
        overlay.remove();
      }
    });
  }
]);

app.controller("AlertsController", [
  "$scope",
  "StorageService",
  function ($scope, StorageService) {
    var entries = StorageService.getEntries();
    $scope.alerts = entries.map(function (entry) {
      return {
        text: entry.alert,
        className: entry.status.className,
        time: new Date(entry.createdAt).toLocaleString(),
        icon:
          entry.status.zone === "Critical Zone"
            ? "🔴"
            : entry.status.zone === "Medium Zone"
              ? "🟡"
              : "🟢"
      };
    });
  }
]);

app.controller("AnalyticsController", [
  "$scope",
  "StorageService",
  function ($scope, StorageService) {
    var entries = StorageService.getEntries();
    var safeCount = 0;
    var criticalCount = 0;
    var mediumCount = 0;

    entries.forEach(function (entry) {
      if (entry.status.zone === "Safe Zone") {
        safeCount += 1;
      } else if (entry.status.zone === "Medium Zone") {
        mediumCount += 1;
      } else if (entry.status.zone === "Critical Zone") {
        criticalCount += 1;
      }
    });

    $scope.analytics = {
      totalBorewells: entries.length,
      safeZones: safeCount,
      criticalZones: criticalCount,
      mediumZones: mediumCount,
      rechargeMethodsUsed: StorageService.getRechargeMethodsUsedCount()
    };
  }
]);
